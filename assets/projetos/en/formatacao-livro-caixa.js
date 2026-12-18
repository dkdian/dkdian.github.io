// English version of the project "formatacao-livro-caixa".
// Same fields as the Portuguese file. Fields left out fall back to the Portuguese text.
registrarTraducao("formatacao-livro-caixa", {
  "titulo": "ERP cash book ready for the spreadsheet",
  "area": "Excel and Power Query automation",
  "cliente": "a distributor",
  "resumo": "The five cash book reports the ERP exports, one per account, become a single table that is already classified. The month-end close starts with the entries read, checked and ready to paste into the control spreadsheet.",
  "resultadoCurto": "4.5 h down to 20 min at most",
  "capa": {
    "imagem": "formatacao-livro-caixa-capa-resumo-en.png",
    "titulo": "ERP cash book ready for the spreadsheet",
    "antes": "4.5 h",
    "depois": "20 min",
    "legenda": "per month-end close, now 10 to 20 minutes",
    "problema": "Five ERP reports cleaned up by hand every month, in text that isn't a table",
    "solucao": "Power Query reads the raw reports and classifies each entry with a mapping table",
    "resultado": "About 3,000 entries a month, with balances matching to the cent"
  },
  "links": [
    { "rotulo": "See the code on GitHub", "url": "https://github.com/dkdian/formatacao-livro-caixa-demo" }
  ],
  "problema": "Every month the client's ERP exported one cash book report per account, five files in total. That report is not a table. It is fixed-width text dumped into a single column, with the description split over two lines, daily balances in the middle, the header repeated on every page, cancelled entries and negative amounts with the sign at the end. Each file was cleaned up by hand, each entry needed a type, category and supplier, and new counterparts had to be tracked down one by one. Only then could the entries be pasted into the month's spreadsheet, and the close took about 4.5 hours.",
  "passos": [
    "The ERP exports one report per account, five a month",
    "The month's files go into a single folder",
    "Power Query reads the raw text and builds the table",
    "The mapping assigns account, type, category and supplier",
    "New counterparts show up in their own tab, with a suggestion",
    "Entries are pasted into the month's tab and balances checked"
  ],
  "antesDepois": [
    ["Cleaning up the 5 reports", "By hand, file by file", "No file cleaned up by hand"],
    ["Reading the ERP report", "Manual", "One query, about 30 s"],
    ["Switching months", "Edit the query path", "Swap the files in the Current folder"],
    ["New counterpart", "Filter the empty type column and search", "Its own tab, with a suggested type and category"],
    ["Balance check", "Manual comparison", "OK or ERROR band on the tab itself"],
    ["Time per close", "About 4.5 hours", "10 to 20 minutes"]
  ],
  "midia": [
    {
      "arquivo": "formatacao-livro-caixa-demo.mp4",
      "poster": "formatacao-livro-caixa-demo-capa.jpg",
      "legenda": "Demo with fictional data in the same layout as the real report, from the ERP's print report to checked entries in the month's spreadsheet"
    }
  ],
  "resultados": [
    "Each close processes about 3,000 entries without cleaning up any file by hand, because Power Query reads the exported reports directly.",
    "Refresh All takes about 30 seconds and returns the entries in the control spreadsheet's format, with account, type, category and supplier.",
    "The closing balances of the five accounts match the ERP report to the cent, and the tab's validation band flags anything that doesn't match.",
    "Close time went from about 4.5 hours to 10 to 20 minutes, and the routine is documented in a numbered guide so another team member can run it."
  ],
  "desafios": [
    {
      "titulo": "A report that isn't a table",
      "texto": "The text comes as fixed width inside one column. The query joins the split description lines, drops balances, totals and cancelled entries, reads the sign at the end of the amount and takes the counterpart's full name from the report's own summary block. Because the query reads the raw report, there is no more file cleanup step."
    },
    {
      "titulo": "Matching the account by code, not by name",
      "texto": "The ERP names the account one way and the spreadsheet another. In the first version, matching by name left more than 2,000 rows unmatched, with no error on screen. The query now identifies the account by the code inside the report and translates the name through a lookup table."
    },
    {
      "titulo": "New counterparts without wrong classification",
      "texto": "When the ERP uses a counterpart that is not yet in the mapping, the row is not classified by guesswork. It shows up in its own tab, with a type and category suggested by keyword rules or by similar counterparts, and is flagged for review. The list only empties once the counterpart is registered."
    },
    {
      "titulo": "Switching months without editing code",
      "texto": "While the query path carried the month's name, every close meant editing the query. Now it reads a fixed folder, and switching months means swapping the files. The lookup tables live inside the workbook itself, which made the file portable and avoided Power Query's privacy level errors."
    }
  ],
  "tecnico": "A single Power Query (M) query reads every .xls file in a folder with Excel.Workbook and parses the fixed-width report by position. The account code comes from the header line, detail lines are split on vertical bars and grouped by entry number (a line with no number continues the previous one), and the counterpart's full description comes from the summary block, read by character position. A second query joins the result with lookup tables kept in the workbook (account, counterpart to type and category, and keyword in the description to supplier) and returns the columns in the monthly tab's layout. A third query lists counterparts missing from the mapping and suggests type and category by keyword or by the most frequent suffix. In the control spreadsheet, two VBA macros anchored on the closing balance block rebuild the running balance column and insert rows without breaking formula ranges, and a validation band compares each account's calculated balance with the ERP report. The known limit is reading by fixed position. If the ERP changes the report's column widths, the empty type filter is what flags it.",
  "nota": "Fictional data, names and screens. The structure and logic reflect the real project."
});
