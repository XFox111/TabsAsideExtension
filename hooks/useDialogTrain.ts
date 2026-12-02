import { type DialogContextType, useDialog } from "@/contexts/DialogProvider";

export default function useDialogTrain(...dialogs: ((dialog: DialogContextType) => Promise<void>)[]): void {
	const dialog = useDialog();

	useEffect(() => {
		(async () => {
			for (const item of dialogs) {
				await item(dialog);
				// eslint-disable-next-line @eslint-react/web-api-no-leaked-timeout
				await new Promise((res) => setTimeout(res, 250));
			}
		})();
		// eslint-disable-next-line @eslint-react/exhaustive-deps
	}, []);
}
