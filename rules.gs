/**
 * ============================================================
 * rules.gs
 * ------------------------------------------------------------
 * Business Rules for Daily Employee Allocation
 * Version 2
 * ============================================================
 */

const Rules = (() => {

  /**
   * ----------------------------------------------------------
   * Girls Pickup Requirement
   *
   * <30 Orders  -> 2 Female
   * >=30 Orders -> 4 Female
   * ----------------------------------------------------------
   */
  function calculateGirlsPickupRequirement(input) {

    const orders = Math.max(
      0,
      Number(input.girlsPickupOrders) || 0
    );

    return {

      total: orders >= 30 ? 4 : 2

    };

  }

  /**
   * ----------------------------------------------------------
   * Boys Pickup Requirement
   *
   * <30 Orders  -> 2 Male
   * >=30 Orders -> 4 Male
   * ----------------------------------------------------------
   */
  function calculateBoysPickupRequirement(input) {

    const orders = Math.max(
      0,
      Number(input.boysPickupOrders) || 0
    );

    return {

      total: orders >= 30 ? 4 : 2

    };

  }

  /**
   * ----------------------------------------------------------
   * Near Delivery Requirement
   *
   * <30 Orders
   *   1 Male + 1 Female
   *
   * 30 - 50 Orders
   *   2 Male + 1 Female
   *
   * >50 Orders
   *   2 Male + 2 Female
   * ----------------------------------------------------------
   */
  function calculateBHDeliveryRequirement(input) {

    const orders = Math.max(
      0,
      Number(input.nearDeliveryOrders) || 0
    );

    if (orders > 50) {

      return {

        male: 2,

        female: 2,

        total: 4

      };

    }

    if (orders >= 30) {

      return {

        male: 2,

        female: 1,

        total: 3

      };

    }

    return {

      male: 1,

      female: 1,

      total: 2

    };

  }

  /**
   * ----------------------------------------------------------
   * Far Delivery Requirement
   *
   * <30 Orders
   *   1 Male + 1 Female
   *
   * 30 - 50 Orders
   *   1 Male + 2 Female
   *
   * >50 Orders
   *   2 Male + 2 Female
   * ----------------------------------------------------------
   */
  function calculateOMVDeliveryRequirement(input) {

    const orders = Math.max(
      0,
      Number(input.farDeliveryOrders) || 0
    );

    if (orders > 50) {

      return {

        male: 2,

        female: 2,

        total: 4

      };

    }

    if (orders >= 30) {

      return {

        male: 1,

        female: 2,

        total: 3

      };

    }

    return {

      male: 1,

      female: 1,

      total: 2

    };

  }

  return {

    calculateGirlsPickupRequirement,

    calculateBoysPickupRequirement,

    calculateNearDeliveryRequirement,

    calculateFarDeliveryRequirement

  };

})();