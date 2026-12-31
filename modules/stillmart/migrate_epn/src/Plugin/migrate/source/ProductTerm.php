<?php

namespace Drupal\migrate_epn\Plugin\migrate\source;

use Drupal\migrate\Plugin\migrate\source\SqlBase;
use Drupal\migrate\Row;

/**
 * A straight-forward SQL-based source plugin, to retrieve category data from
 * the source database.
 *
 * @MigrateSource(
 *   id = "product_term"
 * )
 */
class ProductTerm extends SqlBase
{

  public function query()
  {
    return $this->select('ruproduct', 'a')
      ->fields('a', ['id', 'name']);
  }

  public function fields()
  {
    $fields = [
      'id' => $this->t('ID'),
      'name' => $this->t('Product name')
    ];
    return $fields;
  }

  public function getIds()
  {
    return array(
      'id' => array(
        'type' => 'string',
        'alias' => 'a',
      ),
    );
  }

  public function prepareRow(Row $row)
  {
    if (parent::prepareRow($row) === FALSE) {
      return FALSE;
    }

    //id to 10 symbols
    //$row->setSourceProperty('id', substr($row->getSourceProperty('id'), 0, 10));

    $result_tags = array();
    $tags = explode(" ", $row->getSourceProperty('name'));
    foreach ($tags as $tag) {

      $badSymbols = array("[", "]", ",", "'", '"', "(", ")", "!", ".", " ");
      $tag = mb_strtolower(str_replace($badSymbols, "", $tag));

      $thisTag = \Drupal::entityQuery('taxonomy_term')
        ->condition('vid', "product_tags")
        ->condition('name', $tag)
        ->count()
        ->execute();
      if ($thisTag < 1 && strlen($tag) > 1) {
        array_push($result_tags, $tag);
      }
    }

    $row->setSourceProperty('name', implode(" ", $result_tags));

    return parent::prepareRow($row);

  }

}