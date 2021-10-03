import PropTypes from 'prop-types';
import useOpenState from 'hooks/general/useOpenState';
import EditIcon from '@mui/icons-material/Edit';
import WarningIcon from '@mui/icons-material/ErrorOutline';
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
const ActionsSC = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.space.small};
`;
const TipSC = styled.div`
  position: relative;
`;
const TipButtonSC = styled.button`
  cursor: pointer;
`;
const TipIconSC = styled(WarningIcon)`
  color: #FFB400;
`;
const TipTextSC = styled.span`
  min-width: 185px;
  padding: ${({ theme }) => theme.space.xsmall};
  position: absolute;
  top: 0;
  right: 30px;
  line-height: 1.7;
  color: ${({ theme }) => theme.palette.primary.light};
  font-size: ${({ theme }) => theme.font.size.small};
  background: #FFF;
  border-radius: ${({ theme }) => theme.border.radius.small};
  box-shadow: 0 4px 4px rgba(0, 0, 0, 0.1), 0 4px 18px rgba(0, 0, 0, 0.2);
`;

const EditSection = ({ title, editing, onEdit, onDone, onCancel, children, disableEditing, tip }) => {
  const { elementRef, isOpen, setOpen } = useOpenState();
  return (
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
            <ActionsSC>
              <Button
                color="primary"
                variant="contained"
                onClick={onDone}
              >
                Done
              </Button>
              <Button
                color="secondary"
                variant="contained"
                onClick={onCancel}
              >
                Cancel
              </Button>
            </ActionsSC>
          )
        }
        {
          tip && (
            <TipSC ref={elementRef}>
              <TipButtonSC
                type="button"
                onClick={() => setOpen(state => !state)}
              >
                <TipIconSC />
              </TipButtonSC>
              {
                isOpen && <TipTextSC dangerouslySetInnerHTML={{ __html: tip }} />
              }
            </TipSC>
          )
        }
      </HeaderSC>
      {children}
    </SectionSC>
  );
};

EditSection.propTypes = {
  title: PropTypes.string.isRequired,
  editing: PropTypes.bool,
  onEdit: PropTypes.func,
  onDone: PropTypes.func,
  onCancel: PropTypes.func,
  children: PropTypes.node.isRequired,
  disableEditing: PropTypes.bool,
  tip: PropTypes.string,
};

EditSection.defaultProps = {
  editing: false,
  onEdit: () => {},
  onDone: () => {},
  onCancel: () => {},
  disableEditing: false,
  tip: undefined,
};

export default EditSection;
