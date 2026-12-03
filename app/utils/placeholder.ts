// Filler images until the real photography is available.
// `seed` keeps the same picture on every load.
export function placeholder(seed: string, width: number, height: number) {
  return `https://picsum.photos/seed/vm-${seed}/${width}/${height}`
}

export const loremShort =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus in risus. Phasellus condimentum, purus ac sagittis ultrices, nisi lectus aliquet neque, nec tincidunt nunc mi vitae neque.'

export const loremLong =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero. Sed cursus ante dapibus diam. Sed nisi. Nulla quis sem at nibh elementum imperdiet. Duis sagittis ipsum. Praesent mauris. Fusce nec tellus sed augue semper porta. Mauris massa. Vestibulum lacinia arcu eget nulla. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos.'
