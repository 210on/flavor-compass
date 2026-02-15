import { coffeeDatabase, Coffee, FlavorParams } from './data';

export interface ResultScores extends FlavorParams {
  [key: string]: number | undefined;
}

export interface CalculationResult {
  userScores: ResultScores;
  spectrumScores: {
    roast: number;
    fruitEarth: number;
    cleanFunk: number;
  };
  recommendedCoffees: Coffee[];
  allMatches: Coffee[];
}

export const calculateResults = (answers: { question: any, choice: string }[]): CalculationResult => {
  const scores: ResultScores = {
    acidCitric: 0, acidStone: 0, acidTropical: 0,
    bitterness: 0, sweetChoco: 0, sweetNutty: 0,
    ferment: 0, vegetal: 0, body: 0, cleanliness: 0
  };

  answers.forEach(answer => {
    const { question, choice } = answer;
    if (choice === 'A') {
      Object.entries(question.itemA.params).forEach(([param, value]) => {
        scores[param] = (scores[param] || 0) + (value as number) * 2;
      });
    } else if (choice === 'B') {
      Object.entries(question.itemB.params).forEach(([param, value]) => {
        scores[param] = (scores[param] || 0) + (value as number) * 2;
      });
    }
  });

  const normalizedScores: ResultScores = {};
  Object.keys(scores).forEach(key => {
    const val = scores[key] || 0;
    normalizedScores[key] = Math.max(0, Math.min(10, (val + 10) / 4));
  });

  const roastScore = Math.max(0, Math.min(10, 
    ((normalizedScores.bitterness || 0) * 1.5 + (10 - (normalizedScores.acidCitric || 0)) * 0.5) / 2
  ));
  
  const fruitEarth = Math.max(0, Math.min(10,
    ((normalizedScores.acidCitric || 0) + (normalizedScores.acidStone || 0) + (normalizedScores.acidTropical || 0)) / 3
  ));
  
  const cleanFunk = Math.max(0, Math.min(10,
    ((10 - (normalizedScores.ferment || 0)) + (normalizedScores.cleanliness || 0)) / 2
  ));

  const matches = coffeeDatabase.map(coffee => {
    let similarity = 0;
    Object.keys(normalizedScores).forEach(param => {
      const userVal = normalizedScores[param] || 0;
      const coffeeVal = (coffee.scores as any)[param] || 0;
      similarity += 20 - Math.abs(userVal - coffeeVal) * 2;
    });

    const roastDiff = Math.abs(roastScore - coffee.roastLevel);
    similarity += (10 - roastDiff) * 5;

    return { ...coffee, similarity };
  });

  matches.sort((a, b) => (b.similarity || 0) - (a.similarity || 0));

  return {
    userScores: normalizedScores,
    spectrumScores: { roast: roastScore, fruitEarth, cleanFunk },
    recommendedCoffees: matches.slice(0, 3),
    allMatches: matches
  };
};

export const getPersonalityType = (userScores: ResultScores, spectrumScores: any) => {
  const { acidCitric = 0, bitterness = 0, sweetChoco = 0, sweetNutty = 0, cleanliness = 0 } = userScores;
  
  if (acidCitric > 7 && cleanliness > 7) return 'クリーンで明るい酸を追求する純粋主義者';
  if (bitterness > 7 && spectrumScores.roast > 7) return '深煎りの重厚さに魅了される熟練者';
  if (sweetChoco > 7) return '雑味のないチョコレート感を愛する職人';
  if (sweetNutty > 7) return 'ナッツ系の香ばしさとコクを求める愛好家';
  return 'バランスの取れたコーヒーラバー';
};