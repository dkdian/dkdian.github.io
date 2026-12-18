// English version of the project "painel-financeiro-power-bi".
// Same fields as the Portuguese file. Fields left out fall back to the Portuguese text.
registrarTraducao("painel-financeiro-power-bi", {
  "titulo": "Power BI financial dashboard for the client",
  "area": "Power BI",
  "cliente": "a contract catering company",
  "resumo": "The financial control spreadsheet, once one tab per month, became a single database feeding a Power BI dashboard. The client explores revenue, profit, income statement and cash flow by period, kitchen and customer, without waiting for the monthly report.",
  "resultadoCurto": "Monthly numbers, live, for the client",
  "capa": {
    "imagem": "painel-financeiro-power-bi-capa-resumo-en.png",
    "titulo": "Power BI financial dashboard for the client",
    "antes": "Monthly",
    "depois": "Live",
    "legenda": "value added to the product, model already taken to a 2nd client",
    "problema": "One tab per month, unchecked balances and numbers seen only in the monthly report",
    "solucao": "One yearly base feeding an 8-tab dashboard with P&L, cash flow and filters",
    "resultado": "54 of 55 account and month balances matched the bank statements on the first check"
  },
  "links": [
    { "rotulo": "See the code on GitHub", "url": "https://github.com/dkdian/painel-financeiro-power-bi-demo" }
  ],
  "problema": "The client's numbers lived in a spreadsheet with one tab per month, each with its own formulas, plus a charts tab that had to be adjusted by hand. Seeing an indicator for another period or a specific kitchen meant opening tab after tab or asking the consultancy. The bank account of each entry was not recorded, so the spreadsheet balance could not be checked against bank statements, and two formula errors in the balance column went unnoticed. The client only saw results once a month, in the Word report, and any question about a number turned into an exchange of messages.",
  "passos": [
    "The spreadsheet's monthly tabs are stacked into one table per year",
    "Each entry gets a standard account, category and cost center",
    "Balances are checked against bank statements, account by account",
    "Power BI reads every year's file and calculates the indicators",
    "Eight pages show revenue, profit, efficiency, P&L, cash flow and entries",
    "The client filters by period, kitchen and customer, down to each entry"
  ],
  "antesDepois": [
    ["Database", "One tab per month, each with its own formulas", "One table per year, stacked by the dashboard"],
    ["Account of each entry", "Not recorded, so the balance could not be checked", "Five accounts, checked against bank statements"],
    ["Client access to the numbers", "Once a month, in the Word report", "Any time, in the dashboard"],
    ["Question about a number", "Request to the consultancy and a later answer", "Filter down to the entries behind the number"],
    ["P&L by kitchen", "One cost center at a time in the spreadsheet", "All kitchens side by side, with the spreadsheet's allocation"],
    ["New year", "New spreadsheet and charts rebuilt", "The new year's file enters the dashboard on its own"]
  ],
  "midia": [
    {
      "arquivo": "painel-financeiro-power-bi-demo.mp4",
      "poster": "painel-financeiro-power-bi-demo-capa.jpg",
      "legenda": "Demo with fictional data. Navigating the pages, filtering by period and kitchen and tracing an indicator down to its entries"
    }
  ],
  "resultados": [
    "The client now follows revenue, profit, margins, P&L and cash flow in the dashboard, filtered by period, kitchen and customer, without relying on the monthly report to see their own business.",
    "In the first check against bank statements, 54 of 55 account and month pairs matched with no difference. The remaining pair revealed a payroll that had not been recorded.",
    "The 12 charts the client already knew from the spreadsheet were rebuilt in the dashboard and checked one by one by query against the spreadsheet cells.",
    "Consultancy and client look at the same number. The dashboard uses the same base as the automatic monthly report, and a question about a value is answered by opening the entries behind it.",
    "The model has already been rolled out to a second client."
  ],
  "desafios": [
    {
      "titulo": "From one tab per month to a database",
      "texto": "The spreadsheet had one tab per month, with different spellings for the same category and no bank account. An importer reads the monthly tabs and stacks everything into a single table, with 13 fixed columns and 14 standard categories. Spelling fixes became approved rules, and a category outside the list does not disappear silently but raises an alert. Writing goes through Excel itself so it does not erase charts or formatting in the spreadsheet the team still uses."
    },
    {
      "titulo": "Spreadsheet and bank telling the same story",
      "texto": "Before showing any number to the client, the spreadsheet had to match the bank statements. The check found two errors in the balance column, an investment deducted twice and the first row adding a date as if it were an amount. With both fixed and the account recorded on every entry, balances started matching account by account, month by month."
    },
    {
      "titulo": "A kitchen P&L showing a loss in a profitable year",
      "texto": "Adding up the cost center columns, the P&L showed a loss while the company made a profit that year. The cause was the overhead allocation, spread to the kitchens but never taken out of its own column. The dashboard now allocates taxes and overhead month by month, exactly like the spreadsheet, and shows the kitchens side by side without a total column that should not exist."
    },
    {
      "titulo": "Opening on the right month with no setup",
      "texto": "With no filter applied, the dashboard had to open on the last closed month, not the end of the calendar. The reference month is now the last actual entry, and each chart says in its subtitle which period it shows. When a period is chosen, cards and charts show only the selected months."
    }
  ],
  "tecnico": "The Power Query query reads every yearly file in the folder (Folder.Contents, accepting .xlsx and .xlsm) and stacks the tables, so a new year comes in without editing the model. The model has its own calendar, structure tables for the P&L and cash flow statement and a calculation group that replaced dozens of repeated P&L measures and solved the rollover into the second year. The cash flow balance is recalculated by a measure from a single opening balance and chains correctly because the month axis comes from the calendar, not from the entries table. The allocation of taxes and overhead by cost center follows the spreadsheet formula month by month, checked to the cent. Reference month measures anchor on the last actual entry, never the end of the calendar. The eight pages, in PBIR format, are written by a Python script with Power BI Desktop closed, copying the data model byte for byte, and every number was validated by DAX query against the spreadsheet. The monthly tab importer is Python and writes through Excel via COM. The known limit is the performance of the fully expanded P&L matrix on screen, slower than the query itself, which takes a few seconds.",
  "nota": "Fictional data, names and screens. The structure and logic reflect the real project."
});
