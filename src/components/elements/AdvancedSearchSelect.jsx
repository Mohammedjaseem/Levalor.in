import { useState, useEffect, useRef, useMemo } from "react";
import { ArrowDropDown } from "@mui/icons-material";
import { Search, X } from "lucide-react";
import { debounce } from "lodash";

export const AdvancedSearchSelect = ({
  label,
  required = false,
  options = [],
  onSelect,
  placeholder = "Select an option",
  noResultsMessage = "No matching results found",
  selectedValue = null,
  displayKey = "name",
  disabled = false,
  className = "",
  labelColor = "text-gray-700 dark:text-gray-300",
  bgColor = "bg-gray-50 dark:bg-gray-700",
  borderColor = "border-gray-300 dark:border-gray-600",
  focusRing = "focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-600",
  showClearButton = false,
  showProfilePictures = true,
  additionalInfoKeys = [],
  groupBy = null,
  multiple = false,
  selectedValues = [],
}) => {
  const [searchText, setSearchText] = useState("");
  const [filteredOptions, setFilteredOptions] = useState(options);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [noResults, setNoResults] = useState(false);

  const buttonRef = useRef(null);
  const dropdownRef = useRef(null);
  const inputRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        buttonRef.current &&
        !buttonRef.current.contains(event.target) &&
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Filter options based on search text
  useEffect(() => {
    const filtered = options.filter((option) =>
      String(option[displayKey])
        .toLowerCase()
        .includes(searchText.toLowerCase())
    );
    setFilteredOptions(filtered);
    setNoResults(filtered.length === 0 && searchText !== "");
  }, [options, searchText, displayKey]);

  // Group options if groupBy prop is provided
  const groupedOptions = useMemo(() => {
    if (!groupBy) return null;

    return filteredOptions.reduce((acc, option) => {
      const group = option[groupBy] || "Other";
      if (!acc[group]) acc[group] = [];
      acc[group].push(option);
      return acc;
    }, {});
  }, [filteredOptions, groupBy]);

  const debouncedInputChange = useMemo(
    () => debounce((text) => setSearchText(text), 300),
    []
  );

  const handleInputChange = (e) => {
    debouncedInputChange(e.target.value);
  };

  const handleOptionSelect = (option) => {
    onSelect(option);
    if (!multiple) {
      setDropdownOpen(false);
      setSearchText("");
    }
  };

  const clearSelection = (e) => {
    e.stopPropagation();
    onSelect(null);
  };

  const toggleDropdown = () => {
    if (disabled) return;
    setDropdownOpen((prev) => {
      if (!prev) setTimeout(() => inputRef.current?.focus(), 0);
      return !prev;
    });
  };

  const getOptionDisplay = (option) => {
    if (!option) return null;

    return (
      <div className="flex items-center">
        {showProfilePictures && (option.profile_pic || option.picture) && (
          <img
            src={option.profile_pic || option.picture}
            alt={option[displayKey]}
            className="w-6 h-6 mr-2 rounded-full object-cover"
          />
        )}
        <span className="truncate">
          {option[displayKey]}
          {additionalInfoKeys.map(
            (key) =>
              option[key] && (
                <span
                  key={key}
                  className="text-xs font-medium text-gray-500 dark:text-gray-400 ml-1"
                >
                  - {option[key]}
                </span>
              )
          )}
        </span>
      </div>
    );
  };

  const isOptionSelected = (option) => {
    if (multiple) {
      return selectedValues.some((selected) =>
        typeof selected === "object"
          ? selected.id === option.id
          : selected === option.id
      );
    }
    return (
      selectedValue === option[displayKey] ||
      (typeof selectedValue === "object" && selectedValue?.id === option.id)
    );
  };

  return (
    <div className={`relative w-full ${className}`}>
      {label && (
        <label className={`block text-sm font-medium mb-1 ${labelColor}`}>
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}

      <div
        ref={buttonRef}
        onClick={toggleDropdown}
        className={`flex items-center justify-between w-full min-h-10 py-2 px-3 ${bgColor} border ${borderColor} rounded-lg cursor-pointer ${focusRing} focus:border-transparent transition-colors ${
          disabled ? "opacity-50 cursor-not-allowed" : ""
        }`}
      >
        <div className="flex-1 pr-2 text-sm">
          {multiple ? (
            selectedValues.length > 0 ? (
              <div className="flex flex-wrap gap-1">
                {selectedValues.map((selected) => {
                  const option =
                    typeof selected === "object"
                      ? selected
                      : options.find((opt) => opt.id === selected);
                  return option ? (
                    <span
                      key={option.id}
                      className="inline-flex items-center px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs rounded"
                    >
                      {option[displayKey]}
                    </span>
                  ) : null;
                })}
              </div>
            ) : (
              <span className="text-gray-400">{placeholder}</span>
            )
          ) : selectedValue ? (
            getOptionDisplay(
              typeof selectedValue === "object"
                ? selectedValue
                : options.find(
                    (opt) =>
                      opt[displayKey] === selectedValue ||
                      opt.id === selectedValue
                  )
            )
          ) : (
            <span className="text-gray-400">{placeholder}</span>
          )}
        </div>

        <div className="flex items-center">
          {showClearButton &&
            (multiple ? selectedValues.length > 0 : selectedValue) && (
              <button
                onClick={clearSelection}
                className="p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 mr-1"
                aria-label="Clear selection"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          <ArrowDropDown
            className={`transform transition-transform ${
              dropdownOpen ? "rotate-180" : ""
            }`}
          />
        </div>
      </div>

      {dropdownOpen && (
        <div
          ref={dropdownRef}
          className="absolute z-50 w-full mt-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg overflow-hidden"
        >
          <div className="p-2 border-b border-gray-200 dark:border-gray-700">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-gray-400 dark:text-gray-500" />
              </div>
              <input
                ref={inputRef}
                type="text"
                placeholder="Search..."
                className="block w-full pl-9 pr-3 py-2 bg-gray-50 dark:bg-gray-700 text-sm rounded-md border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:focus:ring-blue-600 dark:focus:border-blue-600"
                onChange={handleInputChange}
                autoFocus
              />
            </div>
          </div>

          <div className="max-h-60 overflow-y-auto">
            {noResults ? (
              <div className="p-3 text-sm text-gray-500 dark:text-gray-400 text-center">
                {noResultsMessage}
              </div>
            ) : groupedOptions ? (
              Object.entries(groupedOptions).map(([groupName, groupItems]) => (
                <div key={groupName}>
                  <div className="px-3 py-2 text-xs font-medium text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-700">
                    {groupName}
                  </div>
                  {groupItems.map((option) => (
                    <div
                      key={option.id}
                      className={`px-3 py-2 text-sm cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 ${
                        isOptionSelected(option)
                          ? "bg-blue-50 dark:bg-blue-900/30"
                          : ""
                      }`}
                      onClick={() => handleOptionSelect(option)}
                    >
                      {getOptionDisplay(option)}
                    </div>
                  ))}
                </div>
              ))
            ) : (
              filteredOptions.map((option) => (
                <div
                  key={option.id}
                  className={`px-3 py-2 text-sm cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 ${
                    isOptionSelected(option)
                      ? "bg-blue-50 dark:bg-blue-900/30"
                      : ""
                  }`}
                  onClick={() => handleOptionSelect(option)}
                >
                  {getOptionDisplay(option)}
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};
