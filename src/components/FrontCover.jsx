import React from 'react';
import BookOpeningAnimation from './BookOpeningAnimation';

export default function FrontCover({ data, onOpenStart, onOpenComplete }) {
  return (
    <BookOpeningAnimation
      data={data}
      onOpenStart={onOpenStart}
      onComplete={onOpenComplete}
    />
  );
}
