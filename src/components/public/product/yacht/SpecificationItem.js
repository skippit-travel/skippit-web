import PropTypes from 'prop-types';

const SpecificationItem = ({ label, value }) => (
  <li className="item">
    <h4 className="label">{label}</h4>
    <span className="value">{value}</span>
  </li>
);
SpecificationItem.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.string.isRequired,
};

export default SpecificationItem;
