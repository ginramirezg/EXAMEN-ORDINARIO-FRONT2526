"use client";

export const FilterComponent = ({
  name,
  setName,
  searchName,
  setSearchName,
  gender,
  setGender,
  status,
  setStatus,
}: {
  name: string;
  setName: React.Dispatch<React.SetStateAction<string>>;
  searchName: string;
  setSearchName: React.Dispatch<React.SetStateAction<string>>;
  gender: string;
  setGender: React.Dispatch<React.SetStateAction<string>>;
  status: string;
  setStatus: React.Dispatch<React.SetStateAction<string>>;
}) => {
  const statusOptions = ["", "Dead", "Alive", "Unknown"];
  const genderOptions = ["", "Female", "Male", "Genderless", "Unknown"];

  const changeStatus = () => {
    const currentIndex = statusOptions.indexOf(status);
    const nextIndex = (currentIndex + 1) % statusOptions.length;
    setStatus(statusOptions[nextIndex]);
  };

  const changeGender = () => {
    const currentIndex = genderOptions.indexOf(gender);
    const nextIndex = (currentIndex + 1) % genderOptions.length;
    setGender(genderOptions[nextIndex]);
  };

  const handleSearch = () => {
    setSearchName(name);
  };

  return (
    <div className="FilterComponent">
      <input
        type="text"
        placeholder="Buscar por nombre"
        value={name}
        onChange={(e) => setName(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            handleSearch();
          }
        }}
      />

      <button onClick={handleSearch}>Buscar</button>

      <button onClick={changeStatus}>
        Estado: {status === "" ? "Todos" : status}
      </button>

      <button onClick={changeGender}>
        Género: {gender === "" ? "Todos" : gender}
      </button>
    </div>
  );
};