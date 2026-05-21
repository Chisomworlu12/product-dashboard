interface Props {
  message?: string;
  onRetry?: () => void;
}

const ErrorState = ({ message = "Something went wrong.", onRetry }: Props) => {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-4">
      <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
        <span className="text-red-500 text-2xl">✕</span>
      </div>
      <p className="text-gray-700 font-medium">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="px-4 py-2 bg-indigo-600 text-white text-sm rounded-lg hover:bg-indigo-700 transition-colors"
        >
          Try Again
        </button>
      )}
    </div>
  );
};

export default ErrorState;