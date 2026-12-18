// English version of the project "relatorio-financeiro-automatico".
// Same fields as the Portuguese file. Fields left out fall back to the Portuguese text.
registrarTraducao("relatorio-financeiro-automatico", {
  "titulo": "Monthly financial report generated straight from Power BI",
  "area": "Python and Power BI automation",
  "cliente": "a contract catering company",
  "resumo": "One click in the control spreadsheet picks the month, refreshes Power BI and delivers the financial report in Word, with charts, income statement, cash flow statement and text already filled in. Time once spent checking numbers now goes entirely to technical analysis, and the report reaches the client sooner.",
  "resultadoCurto": "12 h of assembly down to 5 min",
  "capa": {
    "imagem": "relatorio-financeiro-automatico-capa-resumo-en.png",
    "titulo": "Monthly financial report generated from Power BI",
    "antes": "12 h",
    "depois": "5 min",
    "legenda": "per monthly report, with one click",
    "problema": "Report built by hand in Word, two days a month, with small errors slipping through",
    "solucao": "One button pulls the Power BI numbers and builds the Word report with charts, P&L and cash flow",
    "resultado": "111 items checked against the dashboard, with zero differences"
  },
  "links": [
    { "rotulo": "See the code on GitHub", "url": "https://github.com/dkdian/relatorio-financeiro-automatico-demo" }
  ],
  "problema": "Every month the client's financial report was assembled by hand in Word, in about two days of work (12 hours). Copying charts from the spreadsheet, pasting and adjusting the income statement and cash flow tables and rewriting the paragraphs with the month's numbers. Only then did the manager's review start, another 2 to 3 hours split between analyzing results and checking whether the information was right. Small, nearly invisible errors slipped through easily, such as text reused from the previous month, a chart with an outdated value or a number that didn't match the dashboard. One report even went out with the wrong month's markup. As a result, delivery to the client slipped later into the month, and part of the analysis time went into verifying data.",
  "passos": [
    "The team closes the month's entries in the control spreadsheet",
    "A button in the spreadsheet opens the assistant, which asks for the month",
    "The assistant opens Power BI and refreshes the data",
    "Every number comes from Power BI measures, with no recalculation",
    "Charts and tables are drawn in the delivered report's standard",
    "The Word file comes out ready for the consultant and manager's analysis"
  ],
  "antesDepois": [
    ["Report assembly", "About 12 hours (two days), by hand", "About 5 minutes, with one click"],
    ["Charts, P&L, cash flow and text", "Copied, formatted and rewritten one by one", "Generated from the month's numbers, always in the same standard"],
    ["Trust in the numbers", "Small errors hunted down while reading", "Every number comes from the same source as the dashboard"],
    ["Manager's review time", "Split between checking data and analyzing", "Spent entirely on technical analysis"],
    ["Start of the review", "Only after two days of assembly", "Right after the entries are closed"],
    ["Who can generate it", "Only whoever knew the routine", "Anyone on the team, on any computer"]
  ],
  "midia": [
    {
      "arquivo": "relatorio-financeiro-automatico-demo.mp4",
      "poster": "relatorio-financeiro-automatico-demo-capa.jpg",
      "legenda": "Demo with fictional data, from the click in the spreadsheet to the Word report ready for the consultant's analysis"
    }
  ],
  "resultados": [
    "Report assembly went from about 12 hours to about 5 minutes, including opening and refreshing Power BI, with no chart or table made by hand.",
    "The manager's review starts much earlier in the month, right after entries are closed, and the report reaches the client faster.",
    "Review time, once split between checking information and strategic analysis, now goes entirely to technical analysis of the data. The manager only checks in the base spreadsheet that each transaction has the right category, and deliverables gained depth.",
    "The small errors are gone. Spreadsheet, dashboard and report show the same number because they all come from the same Power BI measures. In the check of a closed month, 111 items from the generator matched the dashboard with no difference.",
    "The consultant gets a list of the month's alerts, such as revenue moving more than 10% or a customer who stopped appearing, and recommendations come with an AI-written draft, highlighted in yellow, to review and approve. Nothing goes to the client without a human read."
  ],
  "desafios": [
    {
      "titulo": "One number, one source",
      "texto": "The spreadsheet, the dashboard and a first version of the generator each calculated the same indicators their own way, and the same percentage once came out with very different values in two places. The rule became that every number comes from a Power BI measure checked against the spreadsheet, and the generator only formats and draws. When a business rule changes, it changes in one place."
    },
    {
      "titulo": "Charts that didn't fit in Word",
      "texto": "The initial idea was to export the Power BI pages and paste the images into the report. Over three rounds, cut-off labels, scrolling tables and tiny pie charts showed that path would not work. Charts are now drawn from the dashboard's numbers, copying the style the client already knew, and the income statement and cash flow come out as images in the spreadsheet's format, with no manual editing."
    },
    {
      "titulo": "Working on anyone's computer",
      "texto": "The first button only worked on its creator's machine. On another computer the dashboard asked for a login, warned about data privacy or didn't open at all. The dashboard now reads the computer's own synced folder, and an assistant checks that Power BI is installed, opens it, refreshes and generates, with no prior setup. Even the antivirus blocking macros that open programs was worked around without touching any security setting."
    },
    {
      "titulo": "A new year without touching the dashboard",
      "texto": "The control spreadsheet is one file per year. Instead of editing the queries every January, the dashboard reads every file in the folder and stacks the years on its own. Balance adjustments between years are recorded as their own entry, so one month's closing balance matches the next month's opening balance."
    }
  ],
  "tecnico": "The Python generator connects to the open Power BI Desktop model (the local Analysis Services instance, found by the process port) with pythonnet and the ADOMD.NET library, and reads every number by DAX query. No indicator is recalculated in Python. Before generating, TMSL commands point the Power Query queries to the computer's local folder and trigger the refresh, and the generator waits until the row count matches the spreadsheet. Charts are drawn in matplotlib in the source spreadsheet's style, the income statement, cash flow and comparison tables become images with Pillow, and the document is assembled with docxtpl and python-docx on a template with an automatic table of contents. An alerts file lists the month's checks and recommendations get a draft from Claude, flagged for review. The assistant is a single executable (PyInstaller) that checks the Power BI Desktop installation, blocks duplicate runs and is called from the spreadsheet by a VBA macro through FollowHyperlink. Everything runs without a Pro, Premium or Fabric license. The known limit is depending on Power BI Desktop on Windows. Without it, the generator has nowhere to read the numbers from.",
  "nota": "Fictional data, names and screens. The structure and logic reflect the real project."
});
