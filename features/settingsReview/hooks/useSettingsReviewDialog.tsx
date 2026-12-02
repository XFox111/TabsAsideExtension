import { type DialogContextType } from "@/contexts/DialogProvider";
import SettingsReviewDialog from "../components/SettingsReviewDialog";
import { settingsForReview } from "../utils/showSettingsReviewDialog";

// eslint-disable-next-line @eslint-react/no-unnecessary-use-prefix
export default function useSettingsReviewDialog(dialog: DialogContextType): Promise<void> {
	return new Promise<void>((res) => {
		settingsForReview.getValue().then((needsReview) => {
			if (needsReview.length > 0)
				dialog.pushCustom(<SettingsReviewDialog />, "alert", () => {
					settingsForReview.removeValue();
					res();
				});
			else res();
		});
	});
}
