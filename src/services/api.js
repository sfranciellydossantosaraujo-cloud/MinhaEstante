const API_URL = 'https://gutendex.com/books/';

export async function getBooks() {
  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error('Não foi possível carregar os livros.');
    }

    const data = await response.json();

    return data.results;
  } catch (error) {
    throw new Error(
      error.message || 'Erro ao conectar com a API.'
    );
  }
}