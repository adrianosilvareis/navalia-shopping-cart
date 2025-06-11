# **Exercício: Carrinho de Compras com Promoções**

Sua tarefa é construir um sistema de **carrinho de compras com promoções**. Esse sistema deve calcular o menor preço total possível para um conjunto de produtos, com base em duas ofertas promocionais:

1. **Leve 3, Pague 2**
2. **Desconto VIP (15%)**

Um usuário pode ser **VIP** ou **Comum**, e o sistema deve automaticamente determinar qual promoção gera o menor preço total para usuários **VIP**.

---

## **Contexto de Negócio**

Uma campanha promocional bem-sucedida pode trazer muitas vantagens para empresas que desejam conquistar novos clientes, aumentar as vendas ou liquidar o estoque. Neste cenário:

- Usuários **Comuns** podem se beneficiar da promoção “Leve 3, Pague 2”.
- Usuários **VIP** podem escolher entre o **desconto VIP (15%)** ou a promoção “Leve 3, Pague 2”, **mas não ambos ao mesmo tempo**.

### Seu objetivo:

- Construir uma aplicação que permita **adicionar/remover** itens do carrinho.
- Aplicar corretamente as promoções para calcular o menor total possível.
- Sugerir a **melhor** promoção para usuários VIP.

---

## **Requisitos Funcionais**

1. **Adicionar e Remover Itens**
    - O sistema deve permitir adicionar produtos ao carrinho e removê-los.

2. **Tipo de Usuário**
    - O sistema deve suportar dois tipos de usuários: **Comum** e **VIP**.
    - Um usuário VIP tem acesso ao desconto VIP **ou** à promoção “Leve 3, Pague 2”, o que for mais vantajoso.

3. **Lógica de Promoções**
    1. **Leve 3, Pague 2**
        - Ao comprar 3 itens, paga-se apenas os 2 mais caros (o mais barato é grátis).
        - Se aplica a múltiplos de 3 (ex: 6 itens → paga 4, etc.).
    2. **Desconto VIP (15%)**
        - Aplica-se a todos os itens do carrinho.
        - Não pode ser combinado com “Leve 3, Pague 2” para usuários VIP.

4. **Cálculo Automático do Melhor Preço**
    - Se o usuário for VIP, o sistema deve calcular **ambas** as promoções e recomendar a de menor valor.
    - Se o usuário for **Comum**, apenas a promoção “Leve 3, Pague 2” é aplicada.

5. **Tabela de Preços**
    - Catálogo base de produtos (preços em USD):

        | Produto  | Preço  |
        |----------|--------|
        | Camiseta | 35.99  |
        | Calça    | 65.50  |
        | Vestido  | 80.75  |

    \* Você pode assumir que esses são os únicos produtos válidos por enquanto, ou estender conforme necessário.

---

## **Cenários de Exemplo**

Abaixo estão alguns cenários de exemplo para garantir que sua solução atenda aos requisitos básicos. Você pode adicionar mais casos conforme achar necessário.

1. **Cliente Comum, 3 Camisetas**
    - **Total Esperado**: 2 × 35.99 = **71.98** (1 camiseta grátis via “Leve 3, Pague 2”).

2. **Cliente Comum, 2 Camisetas + 2 Calças**
    - Item grátis deve ser a Camiseta.
    - **Total Esperado**: (2 × 35.99 + 2 × 65.50) - 35.99 = **137.49**

3. **Cliente VIP, 3 Vestidos**
    - **Desconto VIP**: 15% sobre 3 × 80.75 = 242.25 → ~205.91  
    - **Leve 3, Pague 2**: 2 × 80.75 = 161.50  
    - **Recomendação**: “Leve 3, Pague 2” é melhor → **161.50**

4. **Cliente VIP, 2 Calças + 2 Vestidos**
    - **Desconto VIP**: 15% sobre 293.00 → 249.57  
    - **Leve 3, Pague 2**: Item grátis é uma Calça  
        - Pagos: 1 Calça (65.50) + 2 Vestidos (161.50) = **227.00**

5. **Cliente VIP, 4 Camisetas + 1 Calça**
    - **Desconto VIP**: 15% sobre 209.46 → **178.04**  
    - **Leve 3, Pague 2**: 1 camiseta grátis → 3×35.99 + 65.50 = **173.47**  
    - **Recomendação**: “Leve 3, Pague 2” → **173.47**

Sinta-se à vontade para adicionar seus próprios cenários (incluindo produtos inválidos, 6 ou 7 itens no carrinho etc.) para validar a funcionalidade.

---

## **Melhorias Opcionais**

- **Persistência**: Use um banco de dados real ou armazenamento em memória.  
- **Concorrência**: Demonstre como lidar com atualizações concorrentes no carrinho.  
- **Logs & Observabilidade**: Use logs estruturados, mencione métricas ou monitoramento (útil para cargos sênior).  
- **CI/CD**: Crie um pipeline simples para rodar testes e build (ex: GitHub Actions).

---

## **Entregáveis**

1. **Código-Fonte** em um repositório Git (ou arquivo compactado) que possa ser facilmente executado.
2. **Testes** que cobrem a lógica principal de precificação.
3. **README** com:
    - Guia Rápido: como instalar dependências, rodar a aplicação e os testes.
    - Notas de arquitetura e design: principais classes ou módulos e como promoções são tratadas.
    - Assunções ou decisões de trade-off feitas.

---

## **Como Enviar**

1. **Tempo Estimado**: Esperamos que esse exercício leve cerca de 4 a 6 *horas*.  
2. **Envio**: Envie um link para seu repositório público ou um arquivo compactado.  
3. **Observações**: Caso algo fique incompleto, indique onde você teria ido mais longe se tivesse mais tempo.

---

### **Boa sorte e bom código!**

Estamos ansiosos para avali
