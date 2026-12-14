import Artist, { ArtistDocument } from '../models/artist';
import { ArtistId } from '../types';

/**
 * Finds a single artist in the artist collection.
 * @param {string} _id - The ID of the record to find.
 * @return {promise} A promise that resolves with the Artist that matches the id
 */
export default (_id: ArtistId): Promise<ArtistDocument | null> => {
  return Artist.findById(_id).exec();
};
