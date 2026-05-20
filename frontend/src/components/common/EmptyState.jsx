import Button from './Button.jsx';

const EmptyState = ({ icon: Icon, title, description, action, actionLabel }) => {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-6 text-center animate-fade-in">
      {Icon && (
        <div className="w-16 h-16 rounded-2xl bg-primary-500/10 flex items-center justify-center mb-4">
          <Icon size={28} className="text-primary-400" />
        </div>
      )}
      <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
      {description && <p className="text-slate-400 text-sm max-w-sm mb-6">{description}</p>}
      {action && actionLabel && (
        <Button onClick={action} variant="primary">{actionLabel}</Button>
      )}
    </div>
  );
};

export default EmptyState;
