/**
 * The trade pages, in English. Same template, text specific to each trade, one
 * file per page in `metiers/`: pages import those files, this list is for the
 * scripts. `/en/fiduciaries` is the priority page and the most complete one.
 * The type comes from ../metiers.ts.
 */
import type { Metier } from "../metiers.ts";
import { FIDUCIARIES } from "./metiers/fiduciaries.ts";
import { PUBLIC_ADMINISTRATIONS } from "./metiers/public-administrations.ts";

export const METIERS: ReadonlyArray<Metier> = [FIDUCIARIES, PUBLIC_ADMINISTRATIONS];
