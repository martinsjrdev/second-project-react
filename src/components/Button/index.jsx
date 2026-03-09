import PropTypes from "prop-types";

export function Button({ children, ...props }) {
  return (
    <button
      {...props}
      className="bg-linear-to-b from-[#FE7E5D] to-[#FF6378] 
    text-white text-base font-semibold
    px-6 py-2 
    rounded-full cursor-pointer
    
    /* 2. CLASSES DE TRANSIÇÃO (A Mágica da Animação) */
    transition-all duration-300 ease-in-out
    
    /* 3. EFEITOS DE HOVER (Passar o mouse) */
    hover:scale-105 /* Aumenta levemente */
    hover:shadow-lg /* Sombra suave */
    
    /* 4. EFEITOS DE ACTIVE (Clicar) */
    active:scale-95 /* Encolhe ao pressionar */"
    >
      {children}
    </button>
  );
}

Button.propTypes = {
  children: PropTypes.node.isRequired,
};
