import { X } from 'lucide-react';
import Badge from '../common/Badge.jsx';

const SkillTag = ({ skill, variant = 'primary', onRemove }) => {
  return (
    <Badge variant={variant} className="gap-1.5">
      {skill.name}
      {onRemove && (
        <button
          onClick={() => onRemove(skill)}
          className="hover:text-white transition-colors"
        >
          <X size={10} />
        </button>
      )}
    </Badge>
  );
};

export default SkillTag;
