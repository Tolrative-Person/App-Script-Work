/**
 * ============================================================
 * exportService.gs
 * ------------------------------------------------------------
 * Export Schedule as PDF
 * ============================================================
 */

const ExportService = (() => {

  function exportSchedulePDF() {

    const ss = SpreadsheetApp.getActiveSpreadsheet();

    const sheet =
      ss.getSheetByName(
        SHEETS.FINAL_SCHEDULE
      );

    if (!sheet) {

      Logger.log(
        "Final_Schedule sheet not found."
      );

      return false;

    }

    const url =
      "https://docs.google.com/spreadsheets/d/" +
      ss.getId() +
      "/export?" +
      "format=pdf" +
      "&gid=" +
      sheet.getSheetId() +
      "&portrait=false" +
      "&fitw=true";

    Logger.log("PDF Export URL:");
    Logger.log(url);

    return url;

  }

  return {

    exportSchedulePDF

  };

})();