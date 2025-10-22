export const getImageUrl = (style, seed) =>
  `https://api.dicebear.com/9.x/${style}/svg?seed=${seed}`;

export const getImageUrlByInitials = (initials) =>
  `https://api.dicebear.com/9.x/initials/svg?seed=${initials}`;
