/**
 * ============================================================
 * fairnessEngine.gs
 * ------------------------------------------------------------
 * Calculates fairness score and ranks employees.
 * Version : 2.1
 * ============================================================
 */

const FairnessEngine = (() => {

  /**
   * ----------------------------------------------------------
   * Return best employee
   * ----------------------------------------------------------
   */
  function getBestCandidate(task, candidates) {

    if (!candidates || candidates.length === 0) {

      Logger.log(
        "[WARNING] No candidates for " + task
      );

      return null;

    }

    const ranked =
      sortCandidates(task, candidates);

    if (ranked.length === 0) {

      return null;

    }

    return ranked[0];

  }

  /**
   * ----------------------------------------------------------
   * Sort Candidates
   * ----------------------------------------------------------
   */
  function sortCandidates(task, candidates) {

    return candidates

      .map(employee => {

        return {

          employee,

          score:
            calculateScore(
              employee,
              task
            )

        };

      })

      .sort((a, b) => {

        if (a.score !== b.score) {

          return a.score - b.score;

        }

        // Random tie breaker

        return Math.random() - 0.5;

      })

      .map(item => item.employee);

  }

  /**
   * ----------------------------------------------------------
   * Calculate Score
   * ----------------------------------------------------------
   */
  function calculateScore(employee, task) {

    const stats =
      employee.statistics ||
      {};

    let score = 0;

    //------------------------------------------------------
    // Total Assignments
    //------------------------------------------------------

    score +=
      (stats.totalAssignments || 0) * 2;

    //------------------------------------------------------
    // Same Task Count
    //------------------------------------------------------

    score +=
      getTaskCount(stats, task) * 10;

    //------------------------------------------------------
    // Difficulty
    //------------------------------------------------------

    score +=
      (stats.difficultyScore || 0) * 0.2;

    //------------------------------------------------------
    // Avoid Consecutive
    //------------------------------------------------------

    if (stats.lastTask === task) {

      score += 1000;

    }

    return score;

  }

  /**
   * ----------------------------------------------------------
   * Task Counter
   * ----------------------------------------------------------
   */
  function getTaskCount(stats, task) {

    switch (task) {

      //------------------------------------------
      // Pickup
      //------------------------------------------

      case TASKS.GIRLS_PICKUP:

      case TASKS.BOYS_PICKUP:

        return stats.pickup || 0;

      //------------------------------------------
      // Delivery
      //------------------------------------------

      case TASKS.NEAR_DELIVERY:

      case TASKS.FAR_DELIVERY:

        return stats.delivery || 0;

      //------------------------------------------
      // Washing
      //------------------------------------------

      case TASKS.WASHING:

        return stats.washing || 0;

      //------------------------------------------
      // Ironing
      //------------------------------------------

      case TASKS.IRONING:

        return stats.ironing || 0;

      //------------------------------------------
      // Folding
      //------------------------------------------

      case TASKS.FOLDING:

        return stats.folding || 0;

      default:

        return 0;

    }

  }

  /**
   * ----------------------------------------------------------
   * Debug Ranking
   * ----------------------------------------------------------
   */
  function explain(task, candidates) {

    const rows =

      candidates.map(employee => {

        return {

          Name:
            employee.name,

          Score:
            calculateScore(
              employee,
              task
            ),

          TotalAssignments:
            employee.statistics?.totalAssignments || 0,

          Pickup:
            employee.statistics?.pickup || 0,

          Delivery:
            employee.statistics?.delivery || 0,

          LastTask:
            employee.statistics?.lastTask || ""

        };

      });

    rows.sort(

      (a, b) =>

        a.Score - b.Score

    );

    printObject(rows);

  }

  return {

    getBestCandidate,

    sortCandidates,

    calculateScore,

    explain

  };

})();