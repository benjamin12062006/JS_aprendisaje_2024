import PropTypes from 'prop-types';

function Button({ operador, fn }) {
  return (
    <button 
      type="button" 
      onClick={fn}
      className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
    >
      {operador}
    </button>
  );
}

Button.propTypes = {
    operador: PropTypes.string.isRequired,
    fn: PropTypes.func.isRequired,
};

export default Button;
