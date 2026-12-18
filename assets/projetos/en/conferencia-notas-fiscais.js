// English version of the project "conferencia-notas-fiscais".
// Same fields as the Portuguese file. Fields left out fall back to the Portuguese text.
registrarTraducao("conferencia-notas-fiscais", {
  "titulo": "Invoice matching and payment posting in the ERP",
  "area": "Python automation",
  "cliente": "a forestry company",
  "resumo": "Every Tuesday at 10 a.m. the bot downloads the reports from Drive, creates the week's tab and asks the manager to validate it. Then three buttons check the invoices in the ERP, post the payments and generate the import file.",
  "resultadoCurto": "6 h a week down to 45 min",
  "capa": {
    "imagem": "conferencia-notas-fiscais-capa-resumo-en.png",
    "titulo": "Invoice matching and payment posting in the ERP",
    "antes": "6 h",
    "depois": "45 min",
    "legenda": "a week, more than 85% less time",
    "problema": "Invoices checked one by one in the ERP, with risk of duplicate entries",
    "solucao": "A scheduled bot preps the week, checks each invoice and posts payments after a preview",
    "resultado": "37 payments posted without a single error in the first week"
  },
  "links": [
    { "rotulo": "See the code on GitHub", "url": "https://github.com/dkdian/conferencia-nf-demo" }
  ],
  "problema": "Every week someone had to download two cash flow reports from the client's Drive, save them in a dated folder, build the entries spreadsheet and ask the manager to validate it. Only then did the heavy work start. Many invoices were already in the ERP as open payables, so each one had to be looked up, compared by supplier, amount and due date, marked as paid in its own window and deleted from the spreadsheet so it would not be imported twice. Installments, invoice numbers written differently and small amount differences called for case by case judgment. The work was slow, left no record of what was decided, and one slip became a duplicate entry in the cash flow.",
  "passos": [
    "Every Tuesday at 10 a.m. the bot downloads the reports from Drive",
    "It files them in a dated folder and creates the week's tab",
    "The manager gets a chat message and validates the data",
    "Button 1 checks each invoice in the ERP and suggests an action",
    "Button 2 previews, simulates and posts payments already recorded",
    "Button 3 generates the import file, with no duplicates"
  ],
  "antesDepois": [
    ["Download, folder and weekly spreadsheet", "Done by hand every week", "Automatic, every Tuesday at 10 a.m."],
    ["Asking the manager to validate", "Manual message", "Sent by the bot with the week's summary"],
    ["Checking invoices in the ERP", "One by one, by hand", "Automatic, under 2 min for 79 rows"],
    ["Posting payments already recorded", "Window by window", "36 postings in about 8 min"],
    ["Invoices already in the import file", "Removed by hand", "Removed automatically, with a backup of everything"],
    ["Time per week", "6 hours of validation and data entry", "30 min of validation + 15 min of import"]
  ],
  "midia": [
    {
      "arquivo": "conferencia-notas-fiscais-demo.mp4",
      "poster": "conferencia-notas-fiscais-demo-capa.jpg",
      "legenda": "Demo with the bot and the ERP actually running (only the data is fictional). The Tuesday routine, the manager's validation, the three buttons and the final file"
    }
  ],
  "resultados": [
    "The week's preparation (downloading the reports, dated folder, new tab and message to the manager) happens on its own every Tuesday at 10 a.m.",
    "In the first week in production, 37 payments were posted in the ERP without a single error, after three simulation rounds that took ready rows from 34 of 38 to 37 of 37.",
    "Checking 79 real rows takes under 2 minutes, about 28% faster after an optimization, with results identical to the previous version.",
    "The import file automatically leaves out everything already posted. Human review focuses on the doubtful cases, each with a written reason, and nothing is written to the ERP until the user types the confirmation.",
    "Weekly time went from 6 hours of validation and data entry to half an hour of validation and 15 minutes of import, 45 minutes in total, a cut of more than 85%."
  ],
  "desafios": [
    {
      "titulo": "Posting payments with no risk of an irreversible mistake",
      "texto": "The ERP has no undo button. Posting was designed in layers. A read-only preview, a simulation that fills in the payment window and cancels with saving blocked at the network level, and the real run, which only starts when the user types the confirmation word. In real mode the bot stops at the first problem, checks in the ERP that the entry was paid on the right date and keeps a screenshot of each window."
    },
    {
      "titulo": "Invoices that don't match on the first try",
      "texto": "Installments, numbers with the year and leading zeros, supplier names spelled differently and cent-level differences ruled out a simple comparison. The rule now picks the installment by payment date, accepts variations in numbers and names and adds up several rows that make up a single entry. When the amount paid differs from the balance, the difference is posted as interest or discount and the case is flagged for review."
    },
    {
      "titulo": "Working in the spreadsheet the team is using",
      "texto": "The spreadsheet lives in a shared folder and is usually open. An early version froze the user's Excel. The fix was to detect the open workbook and write into that same window, without saving over edits in progress, never opening a second copy and stopping with a clear message when Excel is busy."
    },
    {
      "titulo": "Accessing the ERP without storing passwords",
      "texto": "For security, the bot never types credentials. The user logs in and the session is saved. Instead of reading the screen, the bot uses the responses the ERP already sends to the browser. The ERP's search changed during the project and started accepting several numbers at once, so the check was adapted to search in batches and retry individually whatever a batch misses."
    }
  ],
  "tecnico": "The Tuesday routine is a Python script scheduled on Windows. It downloads the reports from Google Drive through a service account, applies transformation rules defined in a table inside the workbook (copy, fixed value, mapping, extraction of month and invoice number) and creates the new tab through Excel automation (COM), notifying the manager in Teams. Python is triggered by VBA buttons. The check uses Playwright with a persistent browser profile and intercepts the JSON responses from the ERP's listing API (no HTML scraping), searching in batches of 10 and re-querying individually to guarantee coverage. The matching rule is a pure function tested separately, with normalization of invoice number and supplier, amount tolerances, summing of several rows and installment selection by payment date. Posting fills in the payment form, re-reads the net amount and the balance on screen before confirming and, in simulation, aborts at the network level any request that is not a read. Excel integration is through COM (pywin32), finding the open workbook in the Windows running object table. The import file is generated with openpyxl and notifications go to Teams as Adaptive Cards. There is a step-by-step illustrated guide, validated with a reader with no prior knowledge.",
  "nota": "Fictional data, names and screens. The structure and logic reflect the real project."
});
