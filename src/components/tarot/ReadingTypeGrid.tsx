'use client';

import { ReadingTypeCard } from './ReadingTypeCard';

interface ReadingType {
  id: string;
  title: string;
  description: string;
  defaultDurations: number[];
  prices: Record<number, number>;
}

interface ReadingTypeGridProps {
  readingTypes: ReadingType[];
  selectedReading: string | null;
  onSelect: (id: string) => void;
}

export function ReadingTypeGrid({ readingTypes, selectedReading, onSelect }: ReadingTypeGridProps) {
  const handleSelect = (id: string) => {
    onSelect(id);
  };

  return (
    <section className="sec" id="reading-types">
      <div className="wrap">
        <div className="sec-h center">
          <span className="eyebrow">Choose Your Reading</span>
          <h2>Reading Types</h2>
          <p>Select the area you most need guidance on. Each reading is tailored to your specific question.</p>
        </div>

        <div className="grid g3" style={{ gridTemplateColumns: 'repeat(2, 1fr)' }}>
          {readingTypes.map((reading) => (
            <ReadingTypeCard
              key={reading.id}
              id={reading.id}
              title={reading.title}
              description={reading.description}
              onSelect={handleSelect}
              selected={selectedReading === reading.id}
            />
          ))}
        </div>
      </div>
    </section>
  );
}