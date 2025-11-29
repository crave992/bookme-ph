export const HeaderLogo = () => {
  return (
    <div className='flex items-center space-x-3'>
      {/* Logo Icon */}
      <div className='flex h-8 w-8 items-center justify-center rounded-lg bg-gray-100'>
        <div className='flex h-5 w-5 items-center justify-center rounded-full bg-blue-600'>
          <span className='text-xs font-bold text-white'>B</span>
        </div>
      </div>

      {/* Brand Name */}
      <h1 className='text-2xl font-bold text-blue-600'>
        BookMe<span className='text-gray-900'>.Ph</span>
      </h1>
    </div>
  );
};
