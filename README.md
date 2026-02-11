# 🕐 Greeting Condicional

Um aplicativo web interativo que exibe saudações contextualizadas de acordo com o período do dia, com gradientes visuais dinâmicos e hora atualizada em tempo real.

## 📋 Descrição

**Greeting Condicional** é um projeto React/Next.js minimalista que combina funcionalidade e design moderno. A aplicação detecta automaticamente o horário atual do dispositivo e apresenta:

- 🕰️ Exibição da hora atual em tempo real
- 🎯 Saudação personalizada (Bom dia, Boa tarde, Boa noite)
- 🎨 Gradientes de fundo dinâmicos que mudam conforme o período do dia
- 😊 Emojis expressivos para maior interatividade

## 🚀 Funcionalidades

- ✅ Detecção automática de período do dia (manhã, tarde, noite)
- ✅ Exibição de hora formatada em português (formato 24h)
- ✅ Gradientes de fundo responsivos e elegantes
- ✅ Interface responsiva e centrada na tela
- ✅ Saudações com emojis personalizados por período
- ✅ Sem dependências externas pesadas (apenas Next.js e Tailwind)

## 🛠️ Tecnologias

| Tecnologia | Versão | Descrição |
|-----------|--------|-----------|
| **React** | 19.2.3 | Biblioteca para construção de interfaces |
| **Next.js** | 16.1.6 | Framework React com SSR e otimizações |
| **TypeScript** | ^5 | Linguagem tipada para JavaScript |
| **Tailwind CSS** | ^4 | Framework de CSS utilitário |
| **PostCSS** | via Tailwind | Processador de CSS |

## 📦 Requisitos

- Node.js >= 18.x
- npm ou yarn

## 💾 Instalação

1. Clone o repositório:
```bash
git clone https://github.com/seu-usuario/greeting-condicional.git
cd greeting-condicional
```

2. Instale as dependências:
```bash
npm install
```

## 🏃 Como Executar

### Desenvolvimento
```bash
npm run dev
```
A aplicação será acessível em `http://localhost:3000`

### Produção
```bash
npm run build
npm start
```

## 🧠 Lógica de Funcionamento

### Fluxo Principal

```
1. Renderização do componente Page
   ↓
2. Obter hora atual do sistema
   ↓
3. Verificar período do dia:
   - 0h às 11h59 → Manhã (Bom dia 🥱)
   - 12h às 17h59 → Tarde (Boa tarde 😁)
   - 18h às 23h59 → Noite (Boa noite 😴)
   ↓
4. Atribuir gradiente correspondente:
   - Manhã: Cyan → Azul
   - Tarde: Amarelo → Laranja
   - Noite: Azul escuro → Índigo
   ↓
5. Renderizar interface com hora, saudação e gradiente
```

### Detalhes Técnicos

**Obtenção da Hora:**
- Utiliza `Intl.DateTimeFormat` API nativa do JavaScript
- Formato: HH:MM com padrão 24h em português

```typescript
const fullTIme = new Intl.DateTimeFormat('pt-BR', {
  timeStyle: 'short',
  hour12: false
}).format();

const hour = new Date().getHours();
```

**Seleção do Gradiente:**
- Condiciona CSS classes do Tailwind baseado na hora
- Suporta 3 períodos distintos do dia

**Renderização Condicional:**
- Renderização condicional React para exibir saudação correta
- Gradientes aplicados dinamicamente via classList

## 📁 Estrutura do Projeto

```
greeting-condicional/
├── src/
│   └── app/
│       ├── page.tsx          # Componente principal
│       ├── layout.tsx         # Layout raiz
│       └── globals.css        # Estilos globais
├── public/                    # Arquivos estáticos
├── package.json              # Dependências
├── tsconfig.json             # Configuração TypeScript
├── next.config.ts            # Configuração Next.js
├── tailwind.config.ts        # Configuração Tailwind
├── postcss.config.mjs        # Configuração PostCSS
└── README.md                 # Este arquivo
```

## 🎨 Personalizações Possíveis

Você pode facilmente customizar o projeto:

### Alterar Períodos do Dia
Edite os range de horas em `src/app/page.tsx`:
```typescript
if (hour >= 5 && hour < 12) {
  // Novo período de manhã
}
```

### Modificar Gradientes
Substitua as classes Tailwind nos gradientes:
```typescript
bgArea = 'bg-gradient-to-r from-red-500 to-pink-500'
```

### Adicionar Novos Períodos
Expanda a lógica condicional para madrugada, transição, etc.

### Mudar Idioma
Altere a localização em `Intl.DateTimeFormat`:
```typescript
const fullTIme = new Intl.DateTimeFormat('en-US', {
  timeStyle: 'short',
  hour12: true
}).format();
```

## 🌐 Deploy

### Vercel (Recomendado para Next.js)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Deploy a pasta .next
```

### GitHub Pages
```bash
npm run export
# Deploy a pasta out/
```

## 📝 Exemplo de Uso

Simplesmente acesse o endereço da aplicação. A interface se atualiza automaticamente conforme o período do dia:

- **Período da Manhã (00:00 - 11:59)**: Fundo em tons de azul/ciano
- **Período da Tarde (12:00 - 17:59)**: Fundo em tons de amarelo/laranja  
- **Período da Noite (18:00 - 23:59)**: Fundo em tons de azul escuro/índigo

## 🚧 Melhorias Futuras

- [ ] Adicionar animações de transição entre períodos
- [ ] Implementar seleção de tema/idioma pelo usuário
- [ ] Adicionar som de notificação ao mudar período
- [ ] Suporte a fuso horário customizável
- [ ] Modo escuro/claro manual
- [ ] Animação de pisca na hora (tipo relógio digital)

## 📄 Licença

Este projeto está sob a licença MIT. Sinta-se livre para usar, modificar e distribuir.

## 👨‍💻 Autor

**Thales**  
[GitHub](https://github.com/Thalesffdev) | [Portfolio](https://thalesff.com.br/)

## 🤝 Contribuições

Contribuições são bem-vindas! Sinta-se livre para:
1. Fork o projeto
2. Criar uma branch para sua feature (`git checkout -b feature/nova-funcionalidade`)
3. Commit suas mudanças (`git commit -m 'Adiciona nova funcionalidade'`)
4. Push para a branch (`git push origin feature/nova-funcionalidade`)
5. Abrir um Pull Request

## 💬 Feedback

Se tiver sugestões ou encontrar problemas, abra uma [issue](https://github.com/seu-usuario/greeting-condicional/issues).

---

**Desenvolvido usando React + Next.js + Tailwind CSS**
