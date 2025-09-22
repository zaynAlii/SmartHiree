const SearchCom = () => {
  return (
    <div className="flex items-center mb-4">
      <input
        type="text"
        placeholder="Search or type"
        className="flex-grow px-4 py-2 border rounded-l-md focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      <button className="px-4 py-2 bg-blue-500 text-white rounded-r-md hover:bg-blue-600">
        Search
      </button>
    </div>
  );
};
export default SearchCom;
