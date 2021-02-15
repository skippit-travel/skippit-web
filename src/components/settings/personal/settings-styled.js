import styled from 'styled-components';

const SettingsSection = styled.section`
    padding:10px 0;
    display:grid;
    grid-template-columns: ${props => props.isEditing ? '1fr 2.5fr' : '1fr 2fr .5fr'};
`;
const SettingsLabel = styled.label`
    font-weight:bold;
`;
const SettingsEdit = styled.div`
    text-align:right;
`;
const SettingsButtons = styled.div`
    margin-top:20px;
    text-align:right;
`;

export { SettingsSection, SettingsLabel, SettingsEdit, SettingsButtons };
