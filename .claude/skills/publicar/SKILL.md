---
name: publicar
description: Publica mudanças do portal In Lumen no GitHub Pages pelo fluxo validar → commit/push → pull request → CI → merge → deploy → conferência do site. Use quando pedirem para publicar, subir, fazer o merge, colocar no ar ou abrir PR das mudanças do portal.
---

# Publicar o portal

O workflow `.github/workflows/pages.yml` valida todo PR para a `main` e, após o merge, valida de novo e publica no GitHub Pages: <https://nosreteq.github.io/inlumen/>.

## Regras

- **Merge só com pedido explícito do usuário** na conversa. Abrir PR também só quando ele pedir publicação ou PR.
- Nunca faça push direto na `main`; trabalhe na branch de desenvolvimento indicada pela sessão.
- Nunca pule, desative nem enfraqueça a validação para "ficar verde". Corrija a causa.

## Passos

1. **Validar localmente:**
   ```bash
   node scripts/validar.js
   ```
   Corrija todos os erros (❌). Avisos (⚠️) de cobertura ou grafia também devem ser resolvidos antes de publicar conteúdo novo.

2. **Conferir no navegador**, se a mudança afeta a interface ou o conteúdo: sirva com `python3 -m http.server 8765` e use o Playwright já instalado para abrir as páginas alteradas. Verifique se não há erros de console e se não há rolagem horizontal no mobile (`devices['iPhone 13']`), e veja capturas de tela. Ao final, encerre o servidor.

3. **Atualizar o `CHANGELOG.md`:** acrescente no topo uma nova versão com a data (formato [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/) + [SemVer](https://semver.org/lang/pt-BR/): *minor* para funcionalidade ou conteúdo novo, *patch* para correção). Use as seções Adicionado, Alterado, Corrigido e Removido, escritas para quem usa o portal, e cite o número do PR após criá-lo.

4. **Commit e push** na branch de desenvolvimento, com mensagem descritiva em português e as linhas de atribuição pedidas pela sessão. Antes, sincronize com a `main`:
   ```bash
   git fetch origin main && git merge --no-edit origin/main
   ```

5. **Pull request** para a `main`, com resumo, mudanças e testes realizados. O GitHub é acessado pelo `gh api` (REST; os comandos `gh pr`/`gh issue` não funcionam neste ambiente). Escreva o corpo num arquivo no scratchpad e:
   ```bash
   gh api repos/nosreteq/inlumen/pulls -f title="vX.Y.Z: …" -f head=<branch> -f base=main -F body=@/caminho/corpo.md --jq '.number, .html_url'
   ```

6. **Aguardar o CI do PR**, conferindo se é o do último commit (`git rev-parse HEAD`). Não use `sleep` solto; espere com um comando em segundo plano:
   ```bash
   gh api repos/nosreteq/inlumen/commits/<sha>/check-runs --jq '.check_runs[] | .name + ": " + .status + " " + (.conclusion // "")'
   ```

7. **Merge**, somente se o CI passou e o usuário pediu, travado no último commit:
   ```bash
   gh api -X PUT repos/nosreteq/inlumen/pulls/<n>/merge -f merge_method=merge -f sha=<sha> --jq '.merged, .message'
   ```

8. **Acompanhar o deploy:** a execução `push` na `main` tem os jobs `validar` → `empacotar` (upload do artefato) → `publicar` (deploy). Acompanhe com:
   ```bash
   gh api "repos/nosreteq/inlumen/actions/runs?branch=main&event=push&per_page=1" --jq '.workflow_runs[0] | .id, .status, .conclusion'
   gh api repos/nosreteq/inlumen/actions/runs/<run_id>/jobs --jq '.jobs[] | .name + ": " + .status + " " + (.conclusion // "")'
   ```

9. **Conferir o site:** confirme que os arquivos novos respondem com 200 (pode levar 1 a 2 minutos após o deploy):
   ```bash
   curl -s -o /dev/null -w "%{http_code}\n" https://nosreteq.github.io/inlumen/<arquivo-novo>
   ```

## Falhas conhecidas no deploy

| Sintoma | Causa provável | Ação |
|---|---|---|
| Job `publicar` falha em segundos, **sem passos e sem log** | Regra de proteção do ambiente `github-pages` não permite a branch | Pedir ao usuário: Settings → Environments → `github-pages` → Deployment branches → incluir `main` |
| `deploy-pages` falha com "Fetching artifact metadata failed" ou "No artifacts named github-pages" | Instabilidade transitória do GitHub: o artefato ainda não estava visível | Disparar um **run novo**: `gh api -X POST repos/nosreteq/inlumen/actions/workflows/pages.yml/dispatches -f ref=main`. **Não** reexecute o job no mesmo run (rerun): o rerun envia um 2º artefato no mesmo run e falha com "Multiple artifacts named github-pages" |
| "Multiple artifacts named github-pages" | Foi usado rerun no mesmo run | Disparar um run novo (`dispatches`), como acima |
| `validar` acusa "áudio desatualizado" | O `texto` de uma cena mudou depois da gravação | `python3 scripts/gerar-narracao.py` (incremental), commitar `audio/` e repetir |
| `validar` falha | Erro real de conteúdo ou código | Ler o log (`gh api repos/nosreteq/inlumen/actions/jobs/<job_id>/logs | tail -50`), corrigir localmente e repetir a partir do passo 1 |

Ao terminar, informe ao usuário o link do PR, o resultado do CI e do deploy e o link do site.
