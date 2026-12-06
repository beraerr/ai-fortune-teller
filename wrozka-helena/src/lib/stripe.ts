export interface ReadingRequest {
  spreadId?: string;
  name?: string;
  email?: string;
  birthDate?: string;
  question?: string;
  questions?: string[];
  cards?: { id: number; reversed: boolean }[];
}

/** Starts Stripe Checkout for a package and redirects the browser to it. */
export const handlePayment = async (packageType: string, details: ReadingRequest = {}) => {
  try {
    const response = await fetch('/api/create-checkout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ packageType, ...details }),
    });
    const data = await response.json();
    if (data.url) {
      window.location.href = data.url;
      return;
    }
    console.error('Error creating checkout:', data.error);
    alert('Płatności nie są jeszcze skonfigurowane albo wystąpił błąd. Spróbuj ponownie później.');
  } catch (error) {
    console.error('Payment error:', error);
    alert('Wystąpił błąd podczas przetwarzania płatności. Spróbuj ponownie.');
  }
};

export const PACKAGE_TYPES = {
  '1-question': '1-question',
  '3-questions': '3-questions',
  '5-questions': '5-questions',
  '3-cards': '3-cards',
  '5-cards': '5-cards',
  'love-tarot': 'love-tarot',
  'celtic-cross': 'celtic-cross',
  'yearly': 'yearly',
} as const;
