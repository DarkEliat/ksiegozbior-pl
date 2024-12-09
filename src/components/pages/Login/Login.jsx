import { Button } from '../../ui/button';
import { Field } from '../../ui/field';
import { Heading, Input, Stack } from '@chakra-ui/react';
import { useForm } from 'react-hook-form';

export default function Login()
{
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = handleSubmit((data) => console.log(data));

  return (
    <form>
      <Stack gap="4" align="flex-start" maxWidth="sm">
        <Heading size="5xl">Logowanie</Heading>

        <Field label="Login:" invalid={!!errors.login} errorText={errors.login?.message}>
          <Input {...register('login', { required: 'Login jest wymagany' })} variant="outline" />
        </Field>

        <Field label="Hasło:" invalid={!!errors.password} errorText={errors.password?.message}>
          <Input {...register('password', { required: 'Hasło jest wymagane' })} variant="outline" type="password" />
        </Field>

        <Button type="submit" onClick={onSubmit}>
          Zaloguj się!
        </Button>
      </Stack>
    </form>
  );
}
