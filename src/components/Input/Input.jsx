function Input(props) {
    const { setInput, placeholder, value } = props;
    return (
        <div className="pt-2 w-full relative">
            <input
                value={value}
                onChange={(event) => setInput(event.target.value)}
                id={placeholder}
                type="text"
                className="w-full border-2 border-black rounded-md 
                           px-3 py-3 md:px-4 md:py-4 
                           text-sm sm:text-base md:text-lg
                           focus:outline-none peer"
                required
            />
            <label
                htmlFor={placeholder}
                className="absolute pl-1 pr-1 left-2.5 top-0 bg-white 
                           text-xs sm:text-sm md:text-base
                           peer-focus:top-0 peer-focus:text-xs sm:peer-focus:text-sm 
                           transition-all duration-200 
                           peer-placeholder-shown:text-sm sm:peer-placeholder-shown:text-base md:peer-placeholder-shown:text-lg 
                           peer-placeholder-shown:top-5"
            >
                {placeholder}
            </label>
        </div>
    );
}

export default Input;
