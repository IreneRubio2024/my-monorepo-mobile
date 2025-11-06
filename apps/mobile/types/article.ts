export interface Article {
  id: number;
  attributes: {
    title: string;
    content: string;
    slug?: string;
    createdAt?: string;
    updatedAt?: string;
  };
}
