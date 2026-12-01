/**
 * Breeds that are allowed to have no photograph.
 *
 * List a breed's slug here only after searching and finding no photograph
 * whose license clearly allows commercial use. A listed breed may leave
 * `images` empty. Any other breed with no images fails validation. Images
 * that a listed breed does have are still checked in full.
 */

export const breedsWithoutImages: readonly string[] = [
  "chien-francais-blanc-et-orange",
];
