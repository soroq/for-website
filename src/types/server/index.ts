export type Operator = { email: string; isAdmin: boolean };

export type Identity = {
    email?: unknown;
    email_verified?: unknown;
    firebase?: { sign_in_provider?: unknown };
};

export type Operation = (
    operator: Operator,
    params: URLSearchParams,
) => Response | Promise<Response>;
