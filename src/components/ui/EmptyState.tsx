interface Props {
  message?: string;
}

const EmptyState = ({ message = "No products found." }: Props) => {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-4">
      <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center">
        <span className="text-gray-400 text-2xl">📭</span>
      </div>
      <p className="text-gray-500 font-medium">{message}</p>
    </div>
  );
};

export default EmptyState;