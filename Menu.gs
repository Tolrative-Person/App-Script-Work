/**
 * ============================================================
 * menu.gs
 * ------------------------------------------------------------
 * Custom Spreadsheet Menu
 * Version : 2.2
 * ============================================================
 */

function onOpen() {

  SpreadsheetApp.getUi()

    .createMenu("Laundry Scheduler")

    .addItem(
      "Generate Schedule",
      "menuGenerateSchedule"
    )

    .addItem(
      "Finalize Schedule",
      "menuFinalizeSchedule"
    )

    .addSeparator()

    .addItem(
      "Reset Schedule",
      "menuResetSchedule"
    )

    .addSeparator()

    .addItem(
      "Export PDF",
      "menuExportPDF"
    )

    .addToUi();

}

/**
 * ----------------------------------------------------------
 * Generate Schedule
 * ----------------------------------------------------------
 */
function menuGenerateSchedule() {

  return Scheduler.generateSchedule();

}

/**
 * ----------------------------------------------------------
 * Finalize Existing Schedule
 * ----------------------------------------------------------
 */
function menuFinalizeSchedule() {

  return Finalizer.finalizeSchedule();

}

/**
 * ----------------------------------------------------------
 * Reset Schedule
 * ----------------------------------------------------------
 */
function menuResetSchedule() {

  return ResetService.resetSchedule();

}

/**
 * ----------------------------------------------------------
 * Export Schedule PDF
 * ----------------------------------------------------------
 */
function menuExportPDF() {

  return ExportService.exportSchedulePDF();

}