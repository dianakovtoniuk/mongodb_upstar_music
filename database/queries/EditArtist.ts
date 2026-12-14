import { UpdateQuery } from 'mongoose';
import Artist, { ArtistDocument } from '../models/artist';
import { ArtistId, ArtistProps } from '../types';

/**
 * Edits a single artist in the Artists collection
 * @param {string} _id - The ID of the artist to edit.
 * @param {object} artistProps - An object with a name, age, yearsActive, and genre
 * @return {promise} A promise that resolves when the record is edited
 */
export default (_id: ArtistId, artistProps: ArtistProps) => {
  // Form values arrive as strings; mongoose casts them to the schema types
  return Artist.update({ _id }, artistProps as UpdateQuery<ArtistDocument>).exec();
};
