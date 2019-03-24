import React from 'react';
import withI18n from 'hoc/with-i18n';
import Button from 'components/general/button';

const BusinessAccountFormButtons = ({t, onBack, showNext}) => (
	<div className="profile-edit__buttons">
		{
			onBack && <Button type="button" onClick={onBack}>{t("business.account.form.back")}</Button>
		}
		{
			showNext && <Button type="submit" className="profile-edit__next">{t("business.account.form.next")}</Button>
		}
	</div>
);

export default withI18n(BusinessAccountFormButtons);