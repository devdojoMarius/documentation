# Supabase Deployment

This setup uses the official [Supabase self-hosting via Docker](https://supabase.com/docs/guides/self-hosting/docker) for development purposes.

## Important Note

A core challenge with self-hosting Supabase is that several tokens and secrets must be generated and managed manually.

## Infrastructure Setup

The `supabase/` directory in the infrastructure repository contains the deployment and automation scripts.

In particular, the `setup.sh` script handles:

- Spinning up the required Docker services
- Generating necessary JWTs and secrets
- Writing these values to a `.env` file and exporting them via `setup_environment`

This ensures all generated credentials are available to other parts of the infrastructure during development or further automation steps.

## Development Use Only

This setup is intended for local development and testing. For production, consider a more robust setup with securely managed secrets, backup strategies, and scaling considerations.

