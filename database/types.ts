/**
 * Shared domain types used by the data layer (database/) and the UI (src/).
 */

/** Anything that can be turned into the string form of a MongoDB id. */
export type ArtistId = { toString(): string };

export interface Album {
  title: string;
  date: Date;
  copiesSold: number;
  numberTracks: number;
  image: string;
  revenue: number;
}

/** The fields that can be supplied when creating or editing an artist. */
export type ArtistProps = {
  name?: string;
  age?: number | string;
  yearsActive?: number | string;
  genre?: string;
};

export interface Artist {
  _id: ArtistId;
  name: string;
  age: number;
  yearsActive: number;
  image: string;
  genre: string;
  website: string;
  netWorth: number;
  labelName: string;
  retired: boolean;
  albums: Album[];
}

export interface Range {
  min: number;
  max: number;
}

export type SearchCriteria = {
  name?: string;
  age?: Range;
  yearsActive?: Range;
};

export interface SearchResult {
  all: Artist[];
  count: number;
  offset: number;
  limit: number;
}

/** Values of the artist search form (search criteria plus the sort property). */
export type SearchFormValues = SearchCriteria & {
  sort: string;
};
