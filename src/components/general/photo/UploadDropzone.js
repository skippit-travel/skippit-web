import styled from 'styled-components';

const UploadDropzoneSC = styled.div`
  margin:1em 0;
  padding:1em;
  border:2px dashed rgba(0, 0, 0, 0.23);
  border-radius:4px;
  cursor:pointer;
  display: flex;
  align-items: center;
  flex-direction: column;
  justify-content: center;
  &:focus {
    outline:none;
  }
  color: rgba(0, 0, 0, 0.43);
  p {
    margin-top: 0;
  }
`;

export default UploadDropzoneSC;
