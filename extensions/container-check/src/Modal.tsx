import React, { useState } from 'react';

import { Text, Button, List, ListRowSubtitle, Stepper, Stack, Screen, Section, ScrollView, Navigator, useCartSubscription, reactExtension, useApi, ButtonType } from '@shopify/ui-extensions-react/point-of-sale'

const Modal = () => {
  const cart = useCartSubscription();
  const api = useApi();
  const [eggsValue, setEggsValue] = useState(0);
  const [halfCartonValue, setHalfCartonValue] = useState(0);
  const [fullCartonValue, setFullCartonValue] = useState(0);

  const eggsVariantID = 46240685588702
  const halfCartonVariantID = 46240693059806
  const fullCartonVariantID = 46240693092574

  const [buttonValue, setButtonValue] = useState("basic");

  function updateValue(varID, getter, setter, delta) {
    const oldItemUUID = cart.lineItems.find(v => v.variantId === varID)?.uuid
    if (oldItemUUID) {
      api.cart.removeLineItem(cart.lineItems.find(v => v.variantId === varID)?.uuid)
    }
    const newValue = getter + delta
    setter(newValue)

    if (newValue < 1) {
      api.cart.removeLineItem(varID)
    } else {
      api.cart.addLineItem(varID, newValue)
    }
  }

  return (
    <Navigator>
      <Screen name="Containers" title="Add Eggs to Cart">
        <ScrollView>
          <Section title='Items'>
            <Stack direction="inline" gap="200" flexChildren alignItems='center' padding='200'>
              <Text>Eggs</Text>
              <Stack direction="inline" gap="200" flexChildren alignItems='center' padding='100'>
                <Button title="+6" onPress={() => updateValue(eggsVariantID, eggsValue, setEggsValue, 6)} />
                <Button title="+12" onPress={() => updateValue(eggsVariantID, eggsValue, setEggsValue, 12)} />
              </Stack>
              <Stepper minimumValue={0} initialValue={eggsValue} onValueChanged={(value) => { updateValue(eggsVariantID, eggsValue, setEggsValue, value > eggsValue ? 1 : -1) }} value={eggsValue} />
            </Stack>
          </Section>

          <Section title='Containers'>
            <Stack direction="inline" gap="200" flexChildren alignItems='center' padding='200'>
              <Text>Half Egg Carton</Text>
              <Stepper minimumValue={0} initialValue={halfCartonValue} onValueChanged={(value) => { updateValue(halfCartonVariantID, halfCartonValue, setHalfCartonValue, value > halfCartonValue ? 1 : -1) }} value={halfCartonValue} />
            </Stack>
            <Stack direction="inline" gap="200" flexChildren alignItems='center' padding='200'>
              <Text>Full Egg Carton</Text>
              <Stepper minimumValue={0} initialValue={fullCartonValue} onValueChanged={(value) => { updateValue(fullCartonVariantID, fullCartonValue, setFullCartonValue, value > fullCartonValue ? 1 : -1) }} value={fullCartonValue} />
            </Stack>
          </Section>

          <Button title='BYO Carton / No Carton / SNAP' type={buttonValue as ButtonType} onPress={() => {
            api.cart.addCartProperties({BYO_or_No_or_SNAP_Egg_Carton: 'True'})
            setButtonValue("primary")
            }}></Button>

          <Stack direction='block' alignItems='center' padding='200'>
            <Text variant='captionMedium'>If the customer is paying with SNAP, be sure to charge for containers in a separate transaction using a credit card!</Text>
          </Stack>
        </ScrollView>

      </Screen>
    </Navigator>
  )
}

export default reactExtension('pos.home.modal.render', () => <Modal />);