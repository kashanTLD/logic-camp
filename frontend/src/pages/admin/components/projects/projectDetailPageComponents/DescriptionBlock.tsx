import React from 'react';

type Props = { description?: string };

const DescriptionBlock: React.FC<Props> = ({ description }) => {
  if (!description) return null;
  return (
    <div className="p-4">
      <div className="text-white font-medium mb-2">Description</div>
      <div className="text-white/80 text-sm whitespace-pre-wrap border-l-2 border-aqua/50 pl-3">{description}</div>
    </div>
  );
};

export default DescriptionBlock;
