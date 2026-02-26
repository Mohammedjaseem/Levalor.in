const StatusBadge = ({ status, className = "bg-gray-100 text-gray-800" }) => {
  return (
    <span className={`text-xs px-2 py-1 rounded-full ${className} font-medium`}>
      {status}
    </span>
  );
};

export default StatusBadge;