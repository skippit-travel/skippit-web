import PropTypes from 'prop-types';
import EditIcon from '@material-ui/icons/Edit';
import Button from 'components/general/button/Button';
import Typography from 'components/general/typography/Typography';
import styled from 'styled-components';

const SectionSC = styled.section`
  padding: ${({ theme }) => theme.space.xsmall};
  &:not(:last-child) {
    border-bottom: 1px solid ${props => props.theme.border.color.primary};
  }
`;
const HeaderSC = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: ${({ theme }) => theme.space.xsmall};
`;
const TitleSC = styled(Typography)`
  font-weight: 600;
`;
const EditSC = styled.button`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.space.xxxsmall};
  font-size: ${({ theme }) => theme.font.size.medium};
  cursor: pointer;
  &:hover {
    text-decoration: underline;
  }
`;

const EditSection = ({ title, editing, onEdit, onDone, children, disableEditing }) => (
  <SectionSC>
    <HeaderSC>
      <TitleSC as="h3">{title}</TitleSC>
      {
        !editing && !disableEditing && (
          <EditSC type="button" onClick={onEdit}>
            <EditIcon />
            edit
          </EditSC>
        )
      }
      {
        editing && !disableEditing && (
          <Button
            color="primary"
            variant="contained"
            onClick={onDone}
          >
            Done
          </Button>
        )
      }
    </HeaderSC>
    {children}
  </SectionSC>
);

EditSection.propTypes = {
  title: PropTypes.string.isRequired,
  editing: PropTypes.bool,
  onEdit: PropTypes.func,
  onDone: PropTypes.func,
  children: PropTypes.node.isRequired,
  disableEditing: PropTypes.bool,
};

EditSection.defaultProps = {
  editing: false,
  onEdit: () => {},
  onDone: () => {},
  disableEditing: false,
};

export default EditSection;
