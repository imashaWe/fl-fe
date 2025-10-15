import { useEffect } from "react";
import { clsx } from "keycloakify/tools/clsx";
import { kcSanitize } from "keycloakify/lib/kcSanitize";
import type { TemplateProps } from "keycloakify/login/TemplateProps";
import { getKcClsx } from "keycloakify/login/lib/kcClsx";
import { useInitialize } from "keycloakify/login/Template.useInitialize";
import type { I18n } from "./i18n";
import type { KcContext } from "./KcContext";
import "@fleeko/ui/globals.css";

export default function Template(props: TemplateProps<KcContext, I18n>) {
    const {
        displayInfo = false,
        displayMessage = true,
        socialProvidersNode = null,
        infoNode = null,
        documentTitle,
        kcContext,
        i18n,
        doUseDefaultCss,
        classes,
        children
    } = props;

    const { kcClsx } = getKcClsx({ doUseDefaultCss, classes });

    const { msg, msgStr } = i18n;

    const { realm, auth, url, message, isAppInitiatedAction } = kcContext;

    useEffect(() => {
        document.title = documentTitle ?? msgStr("loginTitle", realm.displayName);
    }, []);

    const { isReadyToRender } = useInitialize({ kcContext, doUseDefaultCss });

    if (!isReadyToRender) {
        return null;
    }

    return (
        <div className="h-screen w-screen grid grid-cols-2">
            <div className="bg-secondary m-4 rounded-md"></div>

            <div className="flex flex-col items-center space-y-2 my-auto">
                {/* App-initiated actions should not see warning messages about the need to complete the action during login. */}
                {displayMessage && message !== undefined && (message.type !== "warning" || !isAppInitiatedAction) && (
                    <div
                        className={clsx(
                            `alert-${message.type}`,
                            kcClsx("kcAlertClass"),
                            `pf-m-${message?.type === "error" ? "danger" : message.type}`
                        )}
                    >
                        <div className="pf-c-alert__icon">
                            {message.type === "success" && <span className={kcClsx("kcFeedbackSuccessIcon")}></span>}
                            {message.type === "warning" && <span className={kcClsx("kcFeedbackWarningIcon")}></span>}
                            {message.type === "error" && <span className={kcClsx("kcFeedbackErrorIcon")}></span>}
                            {message.type === "info" && <span className={kcClsx("kcFeedbackInfoIcon")}></span>}
                        </div>
                        <span
                            className={kcClsx("kcAlertTitleClass")}
                            dangerouslySetInnerHTML={{
                                __html: kcSanitize(message.summary)
                            }}
                        />
                    </div>
                )}
                {children}
                {auth !== undefined && auth.showTryAnotherWayLink && (
                    <form id="kc-select-try-another-way-form" action={url.loginAction} method="post">
                        <div className={kcClsx("kcFormGroupClass")}>
                            <input type="hidden" name="tryAnotherWay" value="on" />
                            <a
                                href="#"
                                id="try-another-way"
                                onClick={() => {
                                    document.forms["kc-select-try-another-way-form" as never].requestSubmit();
                                    return false;
                                }}
                            >
                                {msg("doTryAnotherWay")}
                            </a>
                        </div>
                    </form>
                )}
                {socialProvidersNode}
                {displayInfo && (
                    <div id="kc-info" className={kcClsx("kcSignUpClass")}>
                        <div id="kc-info-wrapper" className={kcClsx("kcInfoAreaWrapperClass")}>
                            {infoNode}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
