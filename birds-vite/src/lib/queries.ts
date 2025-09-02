import { gql } from '@apollo/client';

export const GET_BIRDS = gql`
  query GetBirds {
    birds {
      id
      thumb_url
      image_url
      latin_name
      english_name
      notes {
        id
        comment
        timestamp
      }
    }
  }
`;

export const GET_BIRD = gql`
  query GetBird($id: ID!) {
    bird(id: $id) {
      id
      thumb_url
      image_url
      latin_name
      english_name
      notes {
        id
        comment
        timestamp
      }
    }
  }
`;

export const ADD_NOTE = gql`
  mutation AddNote($birdId: ID!, $comment: String!, $timestamp: Int!) {
    addNote(birdId: $birdId, comment: $comment, timestamp: $timestamp)
  }
`;
