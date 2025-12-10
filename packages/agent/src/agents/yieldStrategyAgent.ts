import { pools } from "../config";
import { RiskProfile } from "../types";

export function choosePool(risk: RiskProfile) {
  switch (risk) {
    case "conservative":
      return pools.fraxUsdcCurve;
    case "aggressive":
      return pools.fraxKrwqCurve;
    default:
      return pools.sfrxUsdVault;
  }
}

