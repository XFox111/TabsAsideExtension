import { type DialogContextType } from "@/contexts/DialogProvider";
import WelcomeDialog from "../components/WelcomeDialog";
import { showWelcomeDialog } from "../utils/showWelcomeDialog";

// eslint-disable-next-line @eslint-react/no-unnecessary-use-prefix
export default function useWelcomeDialog(dialog: DialogContextType): Promise<void> {
	return new Promise<void>((res) => {
		showWelcomeDialog.getValue().then((showWelcome) => {
			if (showWelcome || import.meta.env.DEV)
				dialog.pushCustom(<WelcomeDialog />, "alert", () => {
					showWelcomeDialog.removeValue();
					res();
				});
			else res();
		});
	});
}
