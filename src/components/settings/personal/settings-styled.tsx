import styles from 'components/settings/personal/settings-components.module.css';

const SettingsSection = (props: any) => <section {...props} className={`${styles.settingsSection} ${props.isEditing ? styles.isEditing : ''}`} />;
const SettingsLabel = (props: any) => <label {...props} className={styles.settingsLabel} />;
const SettingsEdit = (props: any) => <div {...props} className={styles.settingsEdit} />;
const SettingsButtons = (props: any) => <div {...props} className={styles.settingsButtons} />;
const SettingsError = (props: any) => <span {...props} className={styles.settingsError} />;

export { SettingsSection, SettingsLabel, SettingsEdit, SettingsButtons, SettingsError };
