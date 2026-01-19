"use client";

import { ApolloClient, InMemoryCache, HttpLink } from "@apollo/client";
import { ApolloProvider } from "@apollo/client/react";

function makeClient() {
    return new ApolloClient({
        link: new HttpLink({
            uri: "https://graphql-pokemon2.vercel.app/",
        }),
        cache: new InMemoryCache({
            typePolicies: {
                Query: {
                    fields: {
                        pokemon: {
                            // Cache โดยใช้ name เป็น key
                            keyArgs: ["name"],
                            merge(_existing, incoming) {
                                return incoming;
                            },
                        },
                    },
                },
                Pokemon: {
                    fields: {
                        evolutions: {
                            merge(_existing = [], incoming) {
                                return incoming;
                            },
                        },
                    },
                },
            },
        }),
        // เพิ่ม defaultOptions สำหรับ error handling
        defaultOptions: {
            watchQuery: {
                errorPolicy: "all",
            },
            query: {
                errorPolicy: "all",
            },
        },
    });
}

export default function ApolloWrapper({ children }: { children: React.ReactNode }) {
    return (
        <ApolloProvider client={makeClient()}>
            {children}
        </ApolloProvider>
    );
}