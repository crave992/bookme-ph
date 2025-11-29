interface StatCardProps {
  value: string;
  label: string;
  color: string;
}

export const StatCard = ({ value, label, color }: StatCardProps) => {
  return (
    <div className='text-center'>
      <div className={`text-4xl font-bold lg:text-5xl ${color} mb-2`}>
        {value}
      </div>
      <div className='text-lg font-semibold text-gray-900'>{label}</div>
    </div>
  );
};
