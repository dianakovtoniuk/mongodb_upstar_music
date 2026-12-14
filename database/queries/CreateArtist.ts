import Artist, { ArtistDocument } from '../models/artist';
import { ArtistProps } from '../types';

/**
 * Finds a single artist in the artist collection.
 * @param {object} artistProps - Object containing a name, age, yearsActive, and genre
 * @return {promise} A promise that resolves with the Artist that was created
 */
export default (artistProps: ArtistProps): Promise<ArtistDocument> => {
  const artist = new Artist(artistProps);

  return artist.save();
};
