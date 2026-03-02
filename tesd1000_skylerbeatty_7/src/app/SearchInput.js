import { forwardRef } from "react";

const SearchInput = forwardRef(function SearchInput(props, ref) {
	return <input ref={ref} placeholder="Looking for something?" {...props} />;
});

export default SearchInput;
