// @flow
import { useState, useCallback } from 'react';
import { ListItemMenu } from 'components/cms/general/list';
import { DropDownMenuItemLink, DropDownMenuItemButton } from 'components/general/menu';

type EmailTemplatesItemMenuProps = {
	template: string,
	onDelete: string => void,
	match: Object
}

const EmailTemplatesItemMenu = ({ template, onDelete, match }: EmailTemplatesItemMenuProps) => {
	const [isOpen, setOpen] = useState(false);
	const onClick = useCallback(() => setOpen(state => !state), []);

	return (
		<ListItemMenu isOpen={isOpen} onClick={onClick}>
			<DropDownMenuItemLink
				icon="edit"
				to={`${match.url}/${template}`}
			>
				Edit
			</DropDownMenuItemLink>
			<DropDownMenuItemLink
				icon="preview"
				to={`${match.url}/test/${template}`}
			>
				Test
			</DropDownMenuItemLink>
			<DropDownMenuItemButton
				icon="delete"
				onClick={() => onDelete(template)}
				className="email-templates-list__item__menu__delete"
			>
				Delete
			</DropDownMenuItemButton>
		</ListItemMenu>
	)
};

export default EmailTemplatesItemMenu;